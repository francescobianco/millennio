PORT ?= 8000

.PHONY: site
site: ## Mostra il sito in locale (altra porta: make site PORT=8080)
	@echo "Sito su http://localhost:$(PORT) (Ctrl+C per fermare)"
	@python3 -m http.server $(PORT) --bind 127.0.0.1 --directory docs

.PHONY: puntata
puntata: ## Monta una puntata in build/ANNO/ (make puntata N=007)
	@test -n "$(N)" || { echo "Uso: make puntata N=007"; exit 1; }
	@bin/build-puntata $(N) $(ANNO)

.PHONY: puntate
puntate: ## Monta tutte le puntate con ricetta demo, quattro alla volta
	@grep -l '^demo: true' src/*/*/puntata.yaml | sed -E 's#src/([0-9]+)/([0-9]+)-.*#\2 \1#' | xargs -P 4 -L 1 bin/build-puntata

.PHONY: pubblica
pubblica: ## Aggiorna feed e sito con le puntate arrivate alla loro data
	@bin/pubblica
