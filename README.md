# VR Tech Assistência — Sergio Rafael

Site institucional e plataforma de triagem rápida para serviços de manutenção, upgrades de hardware e montagem de PCs e notebooks em **Volta Redonda - RJ**.

## Arquitetura e Tecnologias

- **React 19 + Vite**
- **Tailwind CSS v4** (Design Mobile-First e tema escuro técnico)
- **Lucide React** (Iconografia)

```text
src/
├── config/      # Configurações centralizadas da marca, WhatsApp e regiões atendidas
├── data/        # Catálogo de serviços, etapas do processo e FAQ
├── utils/       # Gerador puro de links seguros da API do WhatsApp (wa.me)
└── components/  # Componentes modulares e responsivos de UI
Funcionalidades
Catálogo de Serviços: Detalhamento técnico com CTA direto por serviço.

Simulador de Pré-Orçamento: Triagem interativa por tipo de equipamento (Notebook/Desktop), modalidade (Atendimento no Local ou Bancada na Casa de Pedra) e serviços desejados.

FAQ Interativo: Acordeão acessível para dúvidas frequentes.


### 3. Build de Produção e Commit Final no Git
No terminal do VS Code (`Ctrl + '`), pare o servidor (`Ctrl + C`), valide se o build de produção gera sem erros e salve o commit final:

```powershell
npm run build
git add .
git commit -m "docs: adiciona README e finaliza configuracao de producao"
