@echo off
cd /d "%~dp0"
python -W ignore tools/rag-index/rag_index.py apply
python -W ignore tools/rag-index/rag_index.py index
pause
