# Guia de Execução — auth-tests-lab

## Regra: Micro-Ações Atômicas

Cada ciclo segue este formato:

1. **ANUNCIAR** — "Passo X.Y.Z: [descrição]"
2. **EXPLICAR** — O quê + Por quê (máximo 3 linhas)
3. **EXECUTAR** — Ação única (1 arquivo OU 1 comando)
4. **FEEDBACK** — Resultado (sucesso/erro) + próximo passo

## Proibido

- ❌ Criar >1 arquivo por ciclo sem autorização
- ❌ Executar >1 comando por ciclo sem autorização
- ❌ Pular etapas de explicação
- ❌ Avançar sem confirmação do usuário

## Obrigatório

- ✅ Esperar "Pode prosseguir" do usuário
- ✅ Se erro, explicar causa + perguntar como proceder
- ✅ Ao final de cada Onda, sumário do que foi feito

## Convenção de Nomenclatura

- `passo-{onda}.{bloco}.{acao}` — no commit message quando aplicável
- Ex: `passo-1.14.2` = Onda 1, bloco 14 (prisma), ação 2 (migrate)
