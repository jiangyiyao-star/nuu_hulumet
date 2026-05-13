"""One-off: lowercase SQL keywords in FistulaAI_Hulumed_schema.sql (skip strings & comments)."""
from __future__ import annotations

path = __file__.replace("_lowercase_keywords.py", "FistulaAI_Hulumed_schema.sql")

KEYWORDS = frozenset(
    {
        "set",
        "nocount",
        "ansi_nulls",
        "quoted_identifier",
        "declare",
        "if",
        "begin",
        "end",
        "else",
        "exec",
        "print",
        "use",
        "go",
        "create",
        "table",
        "index",
        "not",
        "null",
        "constraint",
        "primary",
        "key",
        "foreign",
        "references",
        "unique",
        "default",
        "identity",
        "on",
        "delete",
        "cascade",
        "cast",
        "as",
        "select",
        "from",
        "where",
        "top",
        "and",
        "or",
        "exists",
        "insert",
        "into",
        "values",
        "with",
        "case",
        "when",
        "then",
        "bigint",
        "int",
        "bit",
        "nvarchar",
        "nchar",
        "date",
        "datetime2",
        "decimal",
        "sysname",
        "max",
        "is",
        "asc",
        "desc",
        "dateadd",
        "second",
        "scope_identity",
        "sysutcdatetime",
        "off",
        "object_id",
        "db_id",
        "collate",
        "database",
        "sp_executesql",
    }
)


def lower_sql(src: str) -> str:
    out: list[str] = []
    i, n = 0, len(src)
    while i < n:
        if i + 1 < n and src[i : i + 2] == "/*":
            j = src.find("*/", i + 2)
            if j == -1:
                out.append(src[i:])
                break
            out.append(src[i : j + 2])
            i = j + 2
            continue
        if i + 1 < n and src[i : i + 2] == "--":
            j = src.find("\n", i)
            if j == -1:
                out.append(src[i:])
                break
            out.append(src[i : j + 1])
            i = j + 1
            continue
        if src[i] == "N" and i + 1 < n and src[i + 1] == "'":
            out.append("N")
            i += 1
            out.append("'")
            i += 1
            while i < n:
                if src[i] == "'":
                    if i + 1 < n and src[i + 1] == "'":
                        out.append("''")
                        i += 2
                        continue
                    out.append("'")
                    i += 1
                    break
                out.append(src[i])
                i += 1
            continue
        if src[i] == "'":
            out.append("'")
            i += 1
            while i < n:
                if src[i] == "'":
                    if i + 1 < n and src[i + 1] == "'":
                        out.append("''")
                        i += 2
                        continue
                    out.append("'")
                    i += 1
                    break
                out.append(src[i])
                i += 1
            continue
        if src[i].isalpha() or src[i] in "@_":
            j = i
            while j < n and (src[j].isalnum() or src[j] in "@_#$"):
                j += 1
            word = src[i:j]
            low = word.lower()
            out.append(low if low in KEYWORDS else word)
            i = j
            continue
        out.append(src[i])
        i += 1
    return "".join(out)


def main() -> None:
    with open(path, encoding="utf-8") as f:
        src = f.read()
    out = lower_sql(src)
    with open(path, "w", encoding="utf-8", newline="\n") as f:
        f.write(out)
    print("updated", path)


if __name__ == "__main__":
    main()
