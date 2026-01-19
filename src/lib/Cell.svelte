<script lang="ts">
    import type { CellData } from "./minefield_data.svelte";

    interface Props {
        cell: CellData;
        col: number;
        row: number;
        alive: boolean;
        onLeftClick: (col: number, row: number) => void;
        onRightClick: (col: number, row: number) => void;
    }

    let { cell, col, row, alive, onLeftClick, onRightClick }: Props = $props();

    let color = $derived(
        cell.isTrapped || !cell.isUncovered
            ? "black"
            : [
                  "black",
                  "blue",
                  "green",
                  "red",
                  "navy",
                  "maroon",
                  "teal",
                  "black",
                  "gray",
              ][cell.trappedNeighbors],
    );

    function getBackgroundColor() {
        if (cell.isUncovered && cell.isTrapped) {
            return "#cc2222";
        }

        if (cell.isUncovered || (!alive && cell.isTrapped != cell.isFlagged)) {
            return "#aaaaaa";
        }

        return "#cccccc";

        // if (!cell.isUncovered) {
        //     return "#cccccc";
        // }

        // if (!cell.isTrapped) {
        //     return "#aaaaaa";
        // }

        // return "#cc2222";
    }

    function getBorderColor() {
        if (cell.isUncovered && cell.isTrapped) {
            return "#880000";
        }

        if (cell.isUncovered || (!alive && cell.isTrapped != cell.isFlagged)) {
            return "#888888";
        }

        return "#aaaaaa";

        // if (!cell.isUncovered) {
        //     return "#aaaaaa";
        // }

        // if (!cell.isTrapped) {
        //     return "#888888";
        // }

        // return "#880000";
    }
</script>

<!-- svelte-ignore a11y_click_events_have_key_events -->
<!-- svelte-ignore a11y_no_static_element_interactions -->
<div
    style:color
    style:border-color={getBorderColor()}
    style:background-color={getBackgroundColor()}
    onclick={(e) => onLeftClick(col, row)}
    oncontextmenu={(e) => {
        e.preventDefault();
        onRightClick(col, row);
    }}
>
    {#if !cell.isUncovered && cell.isFlagged && !alive && !cell.isTrapped}
        ⚑!
    {:else if !cell.isFlagged && !alive && cell.isTrapped}
        🟎
    {:else if cell.isUncovered}
        {#if cell.trappedNeighbors > 0}
            {cell.trappedNeighbors}
        {/if}
    {:else if cell.isFlagged}
        ⚑
    {/if}

    <!-- {#if !cell.isUncovered && cell.isFlagged}
        ⚑
    {:else if cell.isUncovered && !cell.isTrapped}
        {#if cell.trappedNeighbors > 0}
            {cell.trappedNeighbors}
        {/if}
    {:else if cell.isUncovered && cell.isTrapped}
        🟎
    {/if} -->
</div>

<style>
    div {
        background-color: #cccccc;
        border: 2px solid #aaaaaa;
        border-radius: 10%;
        height: 100%;
        width: 100%;

        display: flex;
        align-items: center;
        justify-content: center;

        font-size: 1.5em;
        font-weight: bolder;

        -webkit-touch-callout: none;
        -webkit-user-select: none;
        -khtml-user-select: none;
        -moz-user-select: none;
        -ms-user-select: none;
        user-select: none;
    }
</style>
