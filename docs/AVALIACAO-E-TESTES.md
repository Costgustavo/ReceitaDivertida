# Avaliação e testes — Receita Divertida

## Objetivo
Avaliar o funcionamento técnico, a navegação, a responsividade e aspectos de acessibilidade da aplicação por meio de testes automatizados.

## Escopo automatizado
- Acesso como visitante e carregamento da página inicial.
- Navegação entre início, catálogo, detalhes, modo cozinha, planejamento, favoritos e perfil.
- Presença de receitas no catálogo.
- Alteração de uma preferência alimentar.
- Verificação do endereço do formulário de feedback.
- Diagnóstico automatizado de acessibilidade com axe-core em páginas selecionadas.
- Execução em Chromium desktop e emulador mobile Pixel 7.

## Como executar localmente
```bash
npm install
npx playwright install chromium
npm run build
npm run test:e2e
```

Para abrir o relatório HTML:
```bash
npm run test:e2e:report
```

## Interpretação dos resultados
Os testes Playwright medem resultados técnicos e de execução de tarefas roteirizadas. O axe-core identifica possíveis problemas de acessibilidade. Esses resultados não equivalem a entrevistas, questionários ou avaliação subjetiva de usuários.

Não registrar testes automatizados como participantes humanos. Não converter sessões de robôs em respostas de satisfação.

## Dados de feedback humano
Até que existam respostas válidas no Typeform ou sessões reais suficientes no Microsoft Clarity, os indicadores de satisfação devem ser apresentados como "sem dados coletados" ou "amostra insuficiente". Resultados de testes automatizados devem aparecer em seção separada.
