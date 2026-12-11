import os
from duckduckgo_search import DDGS
from flask import Flask, jsonify, render_template, request

app = Flask(__name__)

# Кэш для защиты от частых запросов к поисковику
search_cache = {}


@app.route("/")
def index():
    return render_template("index.html")


@app.route("/search")
def search():
    query = request.args.get("q", "").strip()
    if not query:
        return jsonify({"answer": "", "results": []})

    # Проверяем, искали ли мы это недавно
    if query.lower() in search_cache:
        return jsonify(search_cache[query.lower()])

    results = []
    ai_summary = ""

    try:
        with DDGS() as ddgs:
            # 1. Пытаемся получить быструю фактическую сводку (Instant Answer)
            answers = list(ddgs.answers(query))
            if answers:
                ai_summary = answers[0].get("text", "")

            # 2. Получаем топ-5 веб-результатов
            web_results = list(ddgs.text(query, region="ru-ru", max_results=5))
            for r in web_results:
                results.append({
                    "title": r.get("title"),
                    "href": r.get("href"),
                    "body": r.get("body"),
                })

            # Если прямой справки нет, собираем выжимку из первых двух описаний
            if not ai_summary and results:
                snippets = [
                    r["body"] for r in results[:2] if r.get("body")
                ]
                ai_summary = " ".join(snippets)

    except Exception as e:
        print(f"Ошибка поиска: {e}")
        return jsonify({
            "answer": "Не удалось связаться с поисковой сетью. Попробуйте через пару секунд.",
            "results": [],
        })

    response_data = {
        "answer": ai_summary,
        "results": results,
    }

    # Сохраняем в кэш (ограничиваем размер до 100 запросов)
    if len(search_cache) > 100:
        search_cache.clear()
    search_cache[query.lower()] = response_data

    return jsonify(response_data)


if __name__ == "__main__":
    port = int(os.environ.get("PORT", 5000))
    app.run(host="0.0.0.0", port=port)
