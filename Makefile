PORT ?= 8000

.PHONY: site
site: ## Mostra il sito in locale (altra porta: make site PORT=8080)
	@echo "Sito su http://localhost:$(PORT) (Ctrl+C per fermare)"
	@python3 -m http.server $(PORT) --bind 127.0.0.1 --directory docs
