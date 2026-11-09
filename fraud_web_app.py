#!/usr/bin/env python3
"""Launcher for Raksana AI Fraud Detection Web App.

Provides compatibility with Hermes Agent skill conventions and references.
"""

from app import app, logger
import os

if __name__ == "__main__":
    host = os.environ.get("HOST", "0.0.0.0")
    port = int(os.environ.get("PORT", 5000))
    logger.info("Starting Raksana AI Web Application on http://%s:%s", host, port)
    app.run(host=host, port=port, debug=False)
