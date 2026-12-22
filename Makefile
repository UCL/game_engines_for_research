# "make" updates the web pages from the existing data.
# "make all" updates everything, which uses most of a day's OpenAlex searches.
.PHONY: pages all engines citations papers
.NOTPARALLEL:

pages:
	uv run update_web_pages.py

all: engines citations papers pages

engines:
	. ./user_agent.key && uv run update_game_engine_list.py

citations:
	. ./openalexapi.key && uv run update_openalex_citations.py

papers:
	. ./openalexapi.key && uv run update_publication_lists.py
	uv run add_relevancy_to_game_engine_list.py
