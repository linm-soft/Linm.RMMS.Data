@echo off
cd /d "%~dp0"
python -W ignore tools/rag-index/rag_index.py index
python -W ignore tools/rag-index/rag_index.py report
pause
