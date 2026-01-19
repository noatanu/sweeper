<script lang="ts">
    import Cell from "./Cell.svelte";
    import { MinefieldData } from "./minefield_data.svelte";

    let minefield: MinefieldData = $state(new MinefieldData(10, 10, 10));
    let alive: boolean = $state(true);

    function onLeftClick(col: number, row: number): void {
        if (!alive) {
            return;
        }

        let cell = minefield.getCell({ col: col, row: row });

        if (cell.isUncovered) {
            return;
        }

        if (cell.isFlagged) {
            return;
        }

        if (cell.isTrapped) {
            cell.isUncovered = true;
            alive = false;
            console.log("You died.");
            return;
            // TODO: Game over
        }

        minefield.reveal_rec({ col: col, row: row });
    }

    function onRightClick(col: number, row: number): void {
        if (!alive) {
            return;
        }

        let cell = minefield.getCell({ col: col, row: row });

        if (cell.isUncovered) {
            return;
        }

        cell.isFlagged = !cell.isFlagged;
    }

    export function reset(cols: number, rows: number, mines: number) {
        alive = true;
        minefield.regenerate(cols, rows, mines);
    }
</script>

<div style:--cols={minefield.columns} style:--rows={minefield.rows}>
    {#each { length: minefield.rows }, row}
        {#each { length: minefield.columns }, col}
            <Cell
                cell={minefield.getCell({ col: col, row: row })}
                {row}
                {col}
                {alive}
                {onLeftClick}
                {onRightClick}
            />
        {/each}
    {/each}
</div>

<style>
    div {
        display: grid;
        grid-template-columns: repeat(var(--cols), 2em);
        grid-template-rows: repeat(var(--rows), 2em);
    }
</style>
