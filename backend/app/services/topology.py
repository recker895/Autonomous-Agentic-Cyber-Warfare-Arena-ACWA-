def default_topology() -> dict:
    return {
        "nodes": [
            {"id": "edge-fw", "label": "Edge Firewall", "type": "security", "risk": 24},
            {"id": "web-01", "label": "Web Server", "type": "server", "risk": 58},
            {"id": "app-01", "label": "App Server", "type": "server", "risk": 42},
            {"id": "db-01", "label": "PostgreSQL", "type": "database", "risk": 36},
            {"id": "siem", "label": "SIEM", "type": "security", "risk": 18},
            {"id": "workstation", "label": "Analyst Workstation", "type": "client", "risk": 31},
        ],
        "links": [
            {"source": "edge-fw", "target": "web-01"},
            {"source": "web-01", "target": "app-01"},
            {"source": "app-01", "target": "db-01"},
            {"source": "siem", "target": "edge-fw"},
            {"source": "siem", "target": "app-01"},
            {"source": "workstation", "target": "siem"},
        ],
    }
