"""
Telegram Bot + Mini App launcher and scoring engine for Kwork #3277582.
Implements the exact same 0-100 scoring model used in app.js.
"""

from __future__ import annotations

import asyncio
import hashlib
import os
import re
from dataclasses import dataclass
from typing import Literal

from aiogram import Bot, Dispatcher, F
from aiogram.filters import Command, CommandStart
from aiogram.types import (
    InlineKeyboardButton,
    InlineKeyboardMarkup,
    Message,
    WebAppInfo,
)

FormatType = Literal["1/24", "2/48", "3/72", "forever"]

NICHE_BENCH_CPM: dict[str, int] = {
    "auto": 800,
    "finance": 1200,
    "food": 650,
    "crypto": 1400,
    "tech": 950,
    "business": 1150,
    "news": 550,
    "lifestyle": 600,
}

WEIGHTS: dict[str, float] = {
    "cpm": 0.30,
    "er": 0.20,
    "auth": 0.25,
    "place": 0.15,
    "load": 0.10,
}


@dataclass(frozen=True)
class ChannelStats:
    title: str
    niche: str
    subs: int
    avg_views: int
    react_rate: float
    bot_risk_pct: int
    ads_per_week: int


@dataclass(frozen=True)
class ScoreResult:
    handle: str
    total: int
    verdict: str
    cpm: float
    bench_cpm: int
    er: float
    bot_risk_pct: int
    fair_price: int
    cap_applied: bool
    factors: dict[str, int]


PRESET_STATS: dict[str, ChannelStats] = {
    "@fintech_daily": ChannelStats(
        title="Финтех Дэйли",
        niche="finance",
        subs=48200,
        avg_views=13500,
        react_rate=1.9,
        bot_risk_pct=9,
        ads_per_week=4,
    ),
    "@moscow_food_guide": ChannelStats(
        title="Москва: где есть",
        niche="food",
        subs=34600,
        avg_views=6400,
        react_rate=1.15,
        bot_risk_pct=28,
        ads_per_week=5,
    ),
    "@crypto_signals_vip": ChannelStats(
        title="Crypto Signals VIP",
        niche="crypto",
        subs=82400,
        avg_views=7900,
        react_rate=0.22,
        bot_risk_pct=76,
        ads_per_week=11,
    ),
}


def clamp(value: float, low: float, high: float) -> float:
    return max(low, min(high, value))


def normalize_handle(raw: str) -> str:
    s = raw.strip()
    s = re.sub(r"^https?://(www\.)?(t\.me|telegram\.me)/", "", s, flags=re.I)
    s = re.sub(r"^t\.me/", "", s, flags=re.I)
    s = re.split(r"[/?#]", s)[0].lstrip("@")
    if not re.fullmatch(r"[a-zA-Z0-9_]{4,32}", s):
        raise ValueError("Некорректный handle Telegram-канала")
    return f"@{s.lower()}"


def infer_niche(handle: str) -> str:
    h = handle.lower()
    if re.search(r"(fin|bank|invest|rub|money|econom)", h):
        return "finance"
    if re.search(r"(food|eda|eat|cafe|bar|moscow|spb|city|gastro)", h):
        return "food"
    if re.search(r"(crypt|btc|ton|trade|signal|coin|web3)", h):
        return "crypto"
    if re.search(r"(dev|code|tech|ai|it_|data|python|js)", h):
        return "tech"
    if re.search(r"(biz|market|smm|ad|agency|sales|vc)", h):
        return "business"
    if re.search(r"(news|media|live|today|novost)", h):
        return "news"
    return "lifestyle"


def fetch_channel_stats(handle: str, niche: str = "auto") -> ChannelStats:
    """
    Production hook: replace fallback branch with TGStat API + Telethon fetcher.
    """
    if handle in PRESET_STATS:
        base = PRESET_STATS[handle]
        resolved_niche = base.niche if niche == "auto" else niche
        return ChannelStats(
            title=base.title,
            niche=resolved_niche,
            subs=base.subs,
            avg_views=base.avg_views,
            react_rate=base.react_rate,
            bot_risk_pct=base.bot_risk_pct,
            ads_per_week=base.ads_per_week,
        )

    digest = hashlib.sha256(handle.encode("utf-8")).digest()
    r1, r2, r3, r4 = (b / 255.0 for b in digest[:4])
    resolved_niche = infer_niche(handle) if niche == "auto" else niche
    subs = round((8000 + r1 * 64000) / 100) * 100
    er_pct = 11.0 + r2 * 21.0
    avg_views = max(900, round((subs * (er_pct / 100.0)) / 50) * 50)
    bot_risk_pct = round(10 + r3 * 46)
    react_rate = round(0.45 + (1.0 - bot_risk_pct / 100.0) * 1.85, 2)
    ads_per_week = round(3 + r4 * 7)
    return ChannelStats(
        title=handle,
        niche=resolved_niche,
        subs=subs,
        avg_views=avg_views,
        react_rate=react_rate,
        bot_risk_pct=bot_risk_pct,
        ads_per_week=ads_per_week,
    )


def evaluate_channel(
    raw_handle: str,
    price: int,
    fmt: FormatType = "1/24",
    top_hours: int = 1,
    feed_hours: int = 24,
    niche: str = "auto",
) -> ScoreResult:
    handle = normalize_handle(raw_handle)
    if not (300 <= price <= 5_000_000):
        raise ValueError("Цена должна быть в диапазоне от 300 до 5 000 000 ₽")

    stats = fetch_channel_stats(handle, niche)
    bench_cpm = NICHE_BENCH_CPM.get(stats.niche, 800)

    cpm = (price / stats.avg_views) * 1000.0
    s_cpm = int(clamp(round(125.0 - 50.0 * (cpm / bench_cpm)), 0, 100))

    er = (stats.avg_views / stats.subs) * 100.0
    s_er = int(
        clamp(
            round(clamp((er / 28.0) * 70.0, 0, 70) + clamp((stats.react_rate / 2.2) * 30.0, 0, 30)),
            0,
            100,
        )
    )

    s_auth = int(clamp(round(100 - stats.bot_risk_pct), 0, 100))

    top_h = int(clamp(top_hours, 0, 24))
    feed_h = 0 if fmt == "forever" else int(clamp(feed_hours, 6, 168))
    top_pts = 14 if top_h <= 0 else int(clamp(24 + min(top_h, 3) * 10 + max(0, top_h - 3) * 2, 24, 54))
    feed_pts = 46 if fmt == "forever" else int(clamp(round(16 + min(feed_h, 96) * 0.42), 16, 44))
    s_place = int(clamp(top_pts + feed_pts, 0, 100))

    s_load = int(clamp(round(108 - stats.ads_per_week * 7), 10, 100))

    raw_total = (
        WEIGHTS["cpm"] * s_cpm
        + WEIGHTS["er"] * s_er
        + WEIGHTS["auth"] * s_auth
        + WEIGHTS["place"] * s_place
        + WEIGHTS["load"] * s_load
    )
    cap_applied = s_auth < 40 and raw_total > 35.0
    total = round(35.0 if cap_applied else raw_total)

    fair_price = max(500, round(((stats.avg_views / 1000.0) * bench_cpm * 0.90) / 100) * 100)
    verdict = "Брать" if total >= 75 else "Торговаться" if total >= 50 else "Пропустить"

    return ScoreResult(
        handle=handle,
        total=total,
        verdict=verdict,
        cpm=cpm,
        bench_cpm=bench_cpm,
        er=er,
        bot_risk_pct=stats.bot_risk_pct,
        fair_price=fair_price,
        cap_applied=cap_applied,
        factors={
            "cpm": s_cpm,
            "er": s_er,
            "auth": s_auth,
            "place": s_place,
            "load": s_load,
        },
    )


def format_report(res: ScoreResult) -> str:
    cap_note = "\nОграничение: чистота аудитории ниже 40 — потолок 35/100." if res.cap_applied else ""
    return (
        f"Канал: {res.handle}\n"
        f"Оценка: {res.total}/100 — {res.verdict}\n"
        f"CPM: {round(res.cpm):,} ₽ (рынок {res.bench_cpm:,} ₽)\n"
        f"ER: {res.er:.1f}% · Риск накрутки: {res.bot_risk_pct}%\n"
        f"Справедливая цена: ~{res.fair_price:,} ₽\n"
        f"Факторы: CPM {res.factors['cpm']} · Чистота {res.factors['auth']} · "
        f"ER {res.factors['er']} · Условия {res.factors['place']} · Нагрузка {res.factors['load']}"
        f"{cap_note}"
    ).replace(",", " ")


def build_webapp_keyboard(webapp_url: str) -> InlineKeyboardMarkup:
    return InlineKeyboardMarkup(
        inline_keyboard=[
            [InlineKeyboardButton(text="Открыть Ad Score Mini App", web_app=WebAppInfo(url=webapp_url))]
        ]
    )


async def main() -> None:
    token = os.environ["BOT_TOKEN"]
    webapp_url = os.environ["WEBAPP_URL"]

    bot = Bot(token=token)
    dp = Dispatcher()

    @dp.message(CommandStart())
    async def cmd_start(message: Message) -> None:
        await message.answer(
            "Оценка рекламного потенциала Telegram-каналов.\n"
            "Откройте Mini App кнопкой ниже или отправьте:\n"
            "/score @fintech_daily 11500 1/24",
            reply_markup=build_webapp_keyboard(webapp_url),
        )

    @dp.message(Command("score"))
    async def cmd_score(message: Message) -> None:
        parts = (message.text or "").split()
        if len(parts) < 3:
            await message.answer("Формат: /score @channel 11500 [1/24|2/48|3/72|forever]")
            return
        raw_handle = parts[1]
        try:
            price = int(re.sub(r"[^\d]", "", parts[2]))
            fmt_raw = parts[3] if len(parts) >= 4 else "1/24"
            fmt_map: dict[str, tuple[FormatType, int, int]] = {
                "1/24": ("1/24", 1, 24),
                "2/48": ("2/48", 2, 48),
                "3/72": ("3/72", 3, 72),
                "forever": ("forever", 2, 0),
            }
            fmt, top_h, feed_h = fmt_map.get(fmt_raw, ("1/24", 1, 24))
            res = evaluate_channel(raw_handle, price, fmt, top_h, feed_h)
            await message.answer(format_report(res), reply_markup=build_webapp_keyboard(webapp_url))
        except (ValueError, KeyError) as exc:
            await message.answer(f"Ошибка параметров: {exc}")

    @dp.message(F.text)
    async def fallback(message: Message) -> None:
        await message.answer("Используйте /score @channel цена или откройте Mini App.", reply_markup=build_webapp_keyboard(webapp_url))

    await dp.start_polling(bot)


if __name__ == "__main__":
    asyncio.run(main())
