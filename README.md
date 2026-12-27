# Ares Área de Membros

![PHP](https://img.shields.io/badge/PHP-7.4%2B-777BB4?style=flat-square&logo=php&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-ES6%2B-F7DF1E?style=flat-square&logo=javascript&logoColor=black)
![Storage](https://img.shields.io/badge/Storage-JSON%20%2B%20flock-0E1015?style=flat-square)
![License](https://img.shields.io/badge/License-MIT-C43C7B?style=flat-square)

Plataforma de **área de membros** leve, responsiva e sem dependências de build ou banco de dados externo, desenvolvida para consultorias fitness centralizarem aulas em vídeo, guias de leitura, materiais para download, calculadora interativa e gestão de alunos em um único portal.

![Home da Ares Área de Membros](docs/preview-home.png)

---

## Capturas de tela

| Leitor Editorial de Aulas | Calculadora da Refeição Livre |
| :---: | :---: |
| ![Leitor de Aulas](docs/preview-aula.png) | ![Calculadora](docs/preview-calculadora.png) |

| Painel Administrativo | Tela de Login & Primeiro Acesso |
| :---: | :---: |
| ![Painel Admin](docs/preview-admin.png) | ![Login](docs/preview-login.png) |

<p align="center">
  <strong>Versão Mobile (390px)</strong><br><br>
  <img src="docs/preview-mobile.png" alt="Área de Membros no celular" width="320">
</p>

---

## Principais funcionalidades

- **Autenticação por WhatsApp & Primeiro Acesso**
  - Login com número de WhatsApp (com DDD) + senha, com máscara automática.
  - Fluxo dedicado de **Primeiro Acesso** para que alunos recém-cadastrados criem sua própria senha pessoal.
  - Upgrade transparente de hashes legados para `password_hash` (bcrypt) no login e cookies `HttpOnly` / `SameSite=Lax`.
- **Home com Vídeo de Boas-vindas & Trilha**
  - Card de destaque no topo da Home com player `16:9` aberto (YouTube ou MP4) e atalho rápido para edição pelo admin.
  - Card *Continue de onde parou* com barra de progresso sincronizada no back-end.
  - **Sua Trilha** guiada na ordem recomendada, cards de **Acesso Rápido** e **Biblioteca Completa** de módulos.
- **Leitor Editorial de Aulas & Guias**
  - Suporte a vídeos do YouTube, MP4 local, artigos em texto corrido, banners de ação (CTA) e downloads de PDFs.
  - Barra lateral/gaveta recolhível de aulas com status de conclusão sincronizado por aluno.
- **Calculadora Interativa da Refeição Livre**
  - Catálogo de alimentos com busca, filtro por categoria e combos prontos.
  - Orçamento diário configurável, itens personalizados salvos por aluno e botão para copiar o resumo formatado para o check-in.
- **Busca Global (`Cmd/Ctrl + K`)**
  - Modal de pesquisa rápida em módulos, aulas, guias e ferramentas.
- **Painel Admin integrado**
  - **Controle de Acesso por Aluno:** criar, editar, buscar por nome, filtrar (`Todos`, `Ativos`, `Desativados`), ordenar (`A → Z`, `Z → A`, recentes, status), resetar para primeiro acesso, desativar ou excluir definitivamente.
  - **Vídeos & Links:** editar URLs de WhatsApp, app de feedbacks, Instagram e links do YouTube por aula (incluindo o vídeo de boas-vindas do topo da Home).

---

## Stack & Arquitetura

- **Back-end:** PHP 7.4+ (API REST em `api.php` com escrita atômica `LOCK_EX`).
- **Front-end:** SPA em Vanilla JavaScript (ES6+), HTML5 e CSS3 (dark mode editorial com sidebar recolhível no desktop e barra inferior no mobile).
- **Persistência:** arquivos JSON protegidos em `data/` (`users.json` e `content.json`).

```text
ares-membros/
├── api.php                   # API REST autenticada (login, primeiro acesso, progresso, admin)
├── index.html                # Shell da SPA
├── .htaccess                 # Bloqueio de listagem, JSON/logs e headers de segurança
├── assets/
│   ├── css/styles.css        # Design system responsivo (desktop + mobile)
│   ├── js/app.js             # Views, leitor de aulas, calculadora, busca e painel admin
│   ├── img/                  # Logo e ícone
│   ├── pdfs/                 # Pasta para PDFs próprios (ignorados no Git)
│   └── media/                # Pasta para vídeos MP4 próprios (ignorados no Git)
├── data/
│   ├── .htaccess             # Bloqueio HTTP direto ao diretório de dados
│   ├── users.example.json    # Usuários fictícios (admin + aluno demo)
│   └── content.example.json  # Estrutura de módulos e aulas sem links privados
└── docs/
    ├── preview-home.png        # Home com vídeo de boas-vindas
    ├── preview-aula.png        # Leitor editorial e lista de aulas
    ├── preview-calculadora.png # Calculadora interativa da refeição livre
    ├── preview-admin.png       # Painel administrativo de alunos
    ├── preview-login.png       # Login por WhatsApp e primeiro acesso
    └── preview-mobile.png      # Visualização responsiva mobile
```

---

## Como rodar localmente

Requer **PHP 7.4+** (com extensão JSON padrão).

```bash
git clone https://github.com/serpa18/ares-membros.git
cd ares-membros

# Crie os arquivos locais de dados a partir dos exemplos
cp data/users.example.json data/users.json
cp data/content.example.json data/content.json

# Suba o servidor embutido do PHP
php -S 127.0.0.1:8000
```

Acesse `http://127.0.0.1:8000/` e utilize uma das contas de demonstração:

| Perfil | WhatsApp | Senha |
| --- | --- | --- |
| **Administrador** | `(11) 99999-0001` | `demo1234` |
| **Aluno Demo** | `(11) 99999-0002` | `demo1234` |

---

## Adicionando seus próprios conteúdos

- **Links e vídeos do YouTube:** acesse **Painel Admin → Vídeos & Links** e cole os links desejados.
- **PDFs de guias/planilhas:** coloque os arquivos em `assets/pdfs/` e adicione a referência em `attachments[]` dentro de `data/content.json`.
- **Vídeos MP4 locais:** coloque os arquivos em `assets/media/` e defina `"videoType": "mp4"` e `"videoUrl": "assets/media/seu-video.mp4"` na aula desejada.

---

## Deploy em hospedagem compartilhada (cPanel / Apache / LiteSpeed)

1. Envie os arquivos para a pasta raiz do domínio ou subdomínio (ex.: `membros.seudominio.com.br`).
2. Copie `data/users.example.json` para `data/users.json` e `data/content.example.json` para `data/content.json`, garantindo permissão de escrita ao PHP na pasta `data/`.
3. Em atualizações futuras, **não sobrescreva** `data/users.json` para preservar todos os alunos, senhas e progresso.

---

## Segurança & Privacidade

- Os arquivos reais `data/users.json` e `data/content.json`, além de arquivos proprietários em `assets/pdfs/*.pdf` e `assets/media/*.mp4`, estão listados no `.gitignore` e **não são enviados ao GitHub**.
- Todos os telefones, links externos e credenciais neste repositório são placeholders fictícios.
- Em Apache/LiteSpeed, os arquivos `.htaccess` bloqueiam o acesso HTTP direto a `.json` e `.log`. Em Nginx, adicione `deny all;` para `/data/`.

---

## Licença

Distribuído sob a licença **MIT**. Veja [LICENSE](LICENSE) para mais detalhes.
