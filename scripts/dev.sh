#!/usr/bin/env bash
#
# Utilitário para configurar o ambiente e subir o portfólio localmente via Docker.
#
# Uso:
#   ./scripts/dev.sh up        Builda a imagem (se preciso) e sobe o container
#   ./scripts/dev.sh up --build  Força rebuild da imagem antes de subir
#   ./scripts/dev.sh down      Para e remove o container
#   ./scripts/dev.sh restart   Reinicia o container
#   ./scripts/dev.sh logs      Acompanha os logs do container
#   ./scripts/dev.sh status    Mostra o estado atual do container
#   ./scripts/dev.sh open      Abre a página no navegador padrão
#
# Variáveis de ambiente:
#   PORT   Porta local exposta (padrão: 8080)

set -euo pipefail

ROOT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
cd "$ROOT_DIR"

PORT="${PORT:-8080}"
COMMAND="${1:-up}"

log()  { printf '\033[1;32m==>\033[0m %s\n' "$1"; }
warn() { printf '\033[1;33m==>\033[0m %s\n' "$1"; }
die()  { printf '\033[1;31m==>\033[0m %s\n' "$1" >&2; exit 1; }

# --- pré-requisitos --------------------------------------------------------

require_docker() {
  command -v docker >/dev/null 2>&1 || die "Docker não encontrado. Instale em https://docs.docker.com/get-docker/"

  if ! docker info >/dev/null 2>&1; then
    die "O daemon do Docker não está respondendo. Ele está rodando? (ex.: 'sudo systemctl start docker')"
  fi
}

# Resolve 'docker compose' (v2, plugin) ou 'docker-compose' (v1, binário separado).
compose() {
  if docker compose version >/dev/null 2>&1; then
    docker compose "$@"
  elif command -v docker-compose >/dev/null 2>&1; then
    docker-compose "$@"
  else
    die "Nem 'docker compose' nem 'docker-compose' foram encontrados."
  fi
}

port_in_use() {
  if command -v ss >/dev/null 2>&1; then
    ss -ltn 2>/dev/null | awk '{print $4}' | grep -q ":${PORT}\$"
  elif command -v lsof >/dev/null 2>&1; then
    lsof -iTCP:"$PORT" -sTCP:LISTEN >/dev/null 2>&1
  else
    return 1
  fi
}

# --- comandos ---------------------------------------------------------------

cmd_up() {
  require_docker

  if port_in_use; then
    warn "A porta ${PORT} já está em uso. Isso pode ser o próprio container reiniciando, ou outro processo."
    warn "Para usar outra porta: PORT=3000 ./scripts/dev.sh up"
  fi

  local build_flag=()
  if [[ "${2:-}" == "--build" ]]; then
    build_flag=(--build)
  fi

  log "Subindo o portfólio em http://localhost:${PORT}"
  PORT="$PORT" compose up -d "${build_flag[@]}"

  log "Aguardando o healthcheck..."
  local tries=0
  until [[ "$(docker inspect -f '{{.State.Health.Status}}' portfolio-dev 2>/dev/null)" == "healthy" ]]; do
    tries=$((tries + 1))
    if [[ $tries -gt 30 ]]; then
      warn "O container demorou para ficar saudável. Verifique com: ./scripts/dev.sh logs"
      break
    fi
    sleep 1
  done

  log "No ar: http://localhost:${PORT}"
}

cmd_down() {
  require_docker
  log "Parando o container"
  compose down
}

cmd_restart() {
  require_docker
  log "Reiniciando o container"
  compose restart
}

cmd_logs() {
  require_docker
  compose logs -f
}

cmd_status() {
  require_docker
  compose ps
}

cmd_open() {
  local url="http://localhost:${PORT}"
  if command -v xdg-open >/dev/null 2>&1; then
    xdg-open "$url" >/dev/null 2>&1 &
  elif command -v open >/dev/null 2>&1; then
    open "$url"
  else
    warn "Não encontrei um comando para abrir o navegador. Acesse manualmente: $url"
  fi
}

case "$COMMAND" in
  up)       cmd_up "$@" ;;
  down)     cmd_down ;;
  restart)  cmd_restart ;;
  logs)     cmd_logs ;;
  status)   cmd_status ;;
  open)     cmd_open ;;
  *)
    die "Comando desconhecido: '$COMMAND'. Use: up | down | restart | logs | status | open"
    ;;
esac
