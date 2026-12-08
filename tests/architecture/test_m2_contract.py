from __future__ import annotations

import tomllib
from pathlib import Path

import yaml

ROOT = Path(__file__).resolve().parents[2]

def _docs_readme_with_archive() -> str:
    root_text = (ROOT / "docs" / "README.md").read_text(encoding="utf-8")
    assert "reference/release-history-and-boundaries.md" in root_text
    return root_text + "\n" + (ROOT / "docs" / "reference" / "release-history-and-boundaries.md").read_text(encoding="utf-8")


def test_m2_dependencies_and_alembic_head_are_declared() -> None:
    pyproject = tomllib.loads((ROOT / "pyproject.toml").read_text(encoding="utf-8"))

    assert "sqlalchemy[asyncio]>=2.0.51,<2.1" in pyproject["project"]["dependencies"]
    assert "alembic>=1.18.5,<1.19" in pyproject["project"]["dependencies"]
    assert "asyncpg>=0.31,<0.32" in pyproject["project"]["dependencies"]
    assert "pytest-asyncio>=1.4,<2" in pyproject["dependency-groups"]["dev"]
    assert (ROOT / "alembic.ini").is_file()
    migrations = sorted((ROOT / "migrations/versions").glob("*.py"))
    assert migrations[0].name == "0001_identity_and_rls.py"


def test_m2_role_init_and_public_records_exist() -> None:
    required = (
        "docker/postgres/init/001-create-roles.sh",
        "docs/decisions/0001-identity-session-and-rls-boundary.md",
        "docs/reference/http-api-v1.md",
        "docs/operations/database-roles.md",
        "docs/superpowers/specs/2026-07-12-m2-identity-session-rls-design.md",
        "docs/superpowers/plans/2026-07-12-m2-identity-session-rls.md",
    )

    for relative in required:
        assert (ROOT / relative).is_file(), relative


def test_current_backend_has_one_approved_post_m4a_migration() -> None:
    assert [
        path.name for path in (ROOT / "migrations/versions").glob("0004_*.py")
    ] == ["0004_agent_tasks_executions_events.py"]
    assert [
        path.name for path in (ROOT / "migrations/versions").glob("0005_*.py")
    ] == ["0005_dra_candidate_promotion.py"]


def test_database_gate_is_mandatory_locally_and_in_existing_ci_job() -> None:
    pyproject = tomllib.loads((ROOT / "pyproject.toml").read_text(encoding="utf-8"))
    makefile = (ROOT / "Makefile").read_text(encoding="utf-8")
    workflow = (ROOT / ".github/workflows/ci.yml").read_text(encoding="utf-8")
    script = (ROOT / "scripts/run_db_tests.sh").read_text(encoding="utf-8")

    assert "db-check:" in makefile
    assert pyproject["tool"]["pytest"]["ini_options"]["addopts"] == (
        '-m "not database and not mke"'
    )
    check_target = makefile.split("\ncheck: ##", 1)[1].split("\n\n", 1)[0]
    assert '-m "not database and not mke"' in check_target
    assert "$(MAKE) db-check" in check_target
    jobs = yaml.safe_load(workflow)["jobs"]
    assert {
        "python",
        "frontend",
        "compose_db",
        "compose_collaboration_authority",
        "compose_proof",
        "compose",
    } <= set(jobs)
    db_command = "make db-check"
    db_runs = [
        step["run"] for step in jobs["compose_db"]["steps"] if "run" in step
    ]
    compose_runs = [
        step["run"] for step in jobs["compose"]["steps"] if "run" in step
    ]
    python_runs = [
        step["run"] for step in jobs["python"]["steps"] if "run" in step
    ]
    assert db_runs == [db_command, "make down"]
    assert jobs["compose"]["needs"] == [
        "compose_db",
        "compose_collaboration_authority",
        "compose_proof",
    ]
    assert db_command not in compose_runs
    assert 'uv run pytest -q -m "not database and not mke"' in python_runs
    assert "COMPOSE_PROJECT_NAME" in script
    assert script.count("down --volumes --remove-orphans --rmi local") == 2


def test_local_demo_runs_explicit_seed_and_identity_probe() -> None:
    compose = (ROOT / "compose.yaml").read_text(encoding="utf-8")
    proof = (ROOT / "scripts/verify_compose.sh").read_text(encoding="utf-8")

    assert "demo-seed:" in compose
    assert 'command: ["python", "scripts/seed_demo.py"]' in compose
    assert "demo-seed:\n        condition: service_completed_successfully" in compose
    assert "verify_demo_identity.py" in proof


def test_public_docs_preserve_connected_demo_boundary() -> None:
    for relative in ("README.md", "README_CN.md", "CONTRIBUTING.md", "docs/README.md"):
        content = (ROOT / relative).read_text(encoding="utf-8")
        assert "db-check" in content, relative
        assert "connected" in content, relative
