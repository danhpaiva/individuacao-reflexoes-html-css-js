# GitHub Workflows

Esta pasta contém os workflows do GitHub Actions para CI/CD do projeto.

## 📋 Workflows Disponíveis

### 1. `deploy.yml` - Deploy Automático
**Trigger:** Push em `main` ou `develop`

Realiza o deploy automático do site para GitHub Pages.

**Passos:**
1. Checkout do código
2. Configuração do GitHub Pages
3. Upload dos arquivos
4. Deploy para o GitHub Pages

**Tempo estimado:** ~1 minuto

---

### 2. `ci.yml` - Validação e Testes
**Trigger:** Pull requests e pushes em `main` ou `develop`

Valida o código antes do deploy.

**Verificações:**
- ✅ Estrutura de arquivos (index.html, CSS, JS)
- ✅ Sintaxe JavaScript válida
- ✅ HTML básico (DOCTYPE, charset, viewport)
- ✅ Idioma PT-BR configurado
- ✅ Links para CSS e JS corretos

**Tempo estimado:** ~30 segundos

---

## 🚀 Como Usar

### Deploy Automático
Simplesmente faça push para `main` ou `develop`:

```bash
git add .
git commit -m "feat: nova funcionalidade"
git push
```

O deploy acontece automaticamente!

### Validação em Pull Requests
Ao criar um PR, o workflow `ci.yml` executa automaticamente para validar o código.

### Deploy Manual
Você pode disparar o deploy manualmente:

1. Vá para **Actions** no GitHub
2. Selecione "Deploy para GitHub Pages"
3. Clique em **Run workflow**
4. Escolha a branch e confirme

---

## 🔧 Configuração

### Permissões Necessárias

Os workflows precisam das seguintes permissões (já configuradas):

```yaml
permissions:
  contents: read      # Ler o código
  pages: write        # Escrever no GitHub Pages
  id-token: write     # Autenticação
```

### Habilitar Workflows

Se os workflows não executarem:

1. Vá em **Settings → Actions → General**
2. Em **Workflow permissions**, selecione:
   - ✅ `Read and write permissions`
3. Salve as alterações

---

## 📊 Status dos Workflows

Você pode ver o status dos workflows em:
- Aba **Actions** no repositório
- Badge no README (opcional)

### Adicionar Badge ao README

```markdown
[![Deploy](https://github.com/SEU-USUARIO/individuacao-reflexoes-html-css-js/actions/workflows/deploy.yml/badge.svg)](https://github.com/SEU-USUARIO/individuacao-reflexoes-html-css-js/actions/workflows/deploy.yml)

[![CI](https://github.com/SEU-USUARIO/individuacao-reflexoes-html-css-js/actions/workflows/ci.yml/badge.svg)](https://github.com/SEU-USUARIO/individuacao-reflexoes-html-css-js/actions/workflows/ci.yml)
```

---

## 🐛 Troubleshooting

### Workflow falhou
1. Acesse **Actions** no GitHub
2. Clique no workflow com erro
3. Leia os logs detalhados
4. Corrija o problema
5. Faça push novamente

### Permissões negadas
Verifique em **Settings → Actions → General** se as permissões estão corretas.

### Deploy não acontece
1. Confirme que o push foi para `main` ou `develop`
2. Verifique se GitHub Pages está configurado em **Settings → Pages**
3. Source deve ser **GitHub Actions**

---

## 📚 Referências

- [GitHub Actions Docs](https://docs.github.com/actions)
- [GitHub Pages Action](https://github.com/actions/deploy-pages)
- [Workflow Syntax](https://docs.github.com/actions/reference/workflow-syntax-for-github-actions)
