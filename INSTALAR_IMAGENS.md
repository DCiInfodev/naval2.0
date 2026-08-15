# Como adicionar FiguraFundo e FiguraLogo ao jogo

## 📁 Passo 1 — Salvar as imagens na pasta do projeto

Salve os dois arquivos de imagem enviados no chat **nesta pasta**:

```
C:\Users\dci_p\Desktop\JSCRIPT 26\NAVAL BATTLE 26\nav01\
```

Com os seguintes nomes **exatos**:

| Imagem | Nome do arquivo |
|--------|----------------|
| Batalha naval (fundo) | `FiguraFundo.jpg` |
| Logo DCi Indie Game | `FiguraLogo.png` |

## 📦 Passo 2 — Reconstruir o executável com as imagens

Após salvar as imagens, abra um terminal (PowerShell) nesta pasta e execute:

```powershell
npm run rebuild
```

Isso irá gerar um novo `dist\BatalhaNaval.zip` com as imagens embutidas.

## ✅ Passo 3 — Testar no navegador (sem instalar nada)

Abra `nav01.html` diretamente no Chrome/Edge — as imagens aparecerão automaticamente.

---

> **Obs:** O jogo funciona sem as imagens (usa fundo azul escuro e ícone SVG como fallback).
> Com as imagens, o fundo de batalha naval e o logo "DCi Indie Game" aparecerão corretamente.
