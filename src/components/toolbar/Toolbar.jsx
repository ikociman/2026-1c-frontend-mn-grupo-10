import React from "react";
import Button from "../ui/Button.jsx";
import styles from "./Toolbar.module.css";

export default function Toolbar({
                                    draftSearch,
                                    setDraftSearch,
                                    onSearchSubmit,
                                    viewMode,
                                    setViewMode
                                }) {
    return (
        <div className={styles.toolbar}>
            <form onSubmit={onSearchSubmit} className={styles.searchForm}>
                <div className={styles.searchWrapper}>
                    <span className={styles.searchIcon} aria-hidden="true">🔍</span>
                    <input
                        type="text"
                        placeholder="Buscar clínicas..."
                        value={draftSearch}
                        onChange={(e) => setDraftSearch(e.target.value)}
                        className={styles.searchInput}
                    />
                </div>
                <Button type="submit" className={styles.filterButton}>Buscar</Button>
            </form>

            <div className={styles.toggleGroup}>
                <button
                    type="button"
                    className={`${styles.toggleButton} ${viewMode === "lista" ? styles.toggleActive : ""}`}
                    onClick={() => setViewMode("lista")}
                >
                    Lista
                </button>
                <button
                    type="button"
                    className={`${styles.toggleButton} ${viewMode === "calendario" ? styles.toggleActive : ""}`}
                    onClick={() => setViewMode("calendario")}
                >
                    Calendario
                </button>
            </div>
        </div>
    );
}