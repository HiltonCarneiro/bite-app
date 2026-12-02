# Evolução da experiência do usuário

A apresentação pública fica em `/evolucao-ux`. O link no início do Bite leva diretamente à apresentação.

## Referências congeladas

| Versão | Commit | Data | Evidência |
| --- | --- | --- | --- |
| Versão 0 | `7fc292430630cb6677df11bc41aecfbc5f8d337a` | 30/09/2026 | “docs: registra melhorias de experiência do Bite”. A jornada principal estava funcional após o polimento inicial. As mudanças documentadas como comportamentais começam em `ff48122`; identidade, organização neutra, edição, desfazer e feedback de inclusão já existiam. |
| Versão atual | `f0047bc2a8149fdb6cd5755bb3c990c14d17e905` | 02/12/2026 | “docs: publica decisões, planilha e evidências da Unidade 3”. A Vercel registrou esta revisão de `main` como READY e vinculada ao domínio público. A revisão funcional está em `a7d74d6`. |

O inventário comparativo, incluindo atribuições, justificativas, efeitos esperados e referências de código, está em [evolucao-ux.ts](../../src/data/evolucao-ux.ts). As práticas presentes desde a Versão 0 aparecem como contexto. O caso Facebook oferece somente prévia pública e permanece sem atribuição. Consulte o [inventário da Unidade 3](./README.md) e a [matriz anterior](../academico/matriz_vieses_growth_bite.xlsx) para as decisões que ficaram fora da implementação.

## Reproduzir as capturas

Crie duas worktrees destacadas, com as revisões acima. Instale cada lockfile com `npm ci`, use `npm run build` e inicie cada build em um terminal próprio:

```text
npm run start -- --hostname 127.0.0.1 --port 3055
npm run start -- --hostname 127.0.0.1 --port 3056
```

Na cópia que contém a apresentação, use `npm ci` e `npx playwright install chromium`. Execute:

```text
node scripts/capturar-evolucao-ux.mjs ../bite-versao-0 http://127.0.0.1:3055 ../bite-versao-atual http://127.0.0.1:3056
```

Para usar o Chrome instalado, defina `BITE_BROWSER=chrome` (PowerShell: `$env:BITE_BROWSER='chrome'`). As portas e os caminhos da linha de comando precisam corresponder às worktrees servidas. O script verifica o SHA e o estado dos arquivos rastreados das duas worktrees antes de gravar.

As capturas foram geradas com Node 24, Next.js 16.3.6 na Versão 0 e 16.4.6 na versão atual, usando Chrome via Playwright. Os arquivos WebP mantêm as dimensões dos originais de 1440 × 900 e 390 × 844. O [manifesto](../../public/images/evolucao-ux/manifesto.json) registra revisões, dimensões, rotas, rolagem, estados e SHA-256. Só o relógio e os identificadores foram fixados durante a jornada fictícia. A ficha alimentar estava ausente na Versão 0, então o par mostra o início autêntico da mesma página de produto. As imagens da apresentação são arquivos estáticos do repositório.
