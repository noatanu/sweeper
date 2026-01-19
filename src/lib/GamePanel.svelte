<script lang="ts">
    import MenuBar from "./MenuBar.svelte";
    import Minefield from "./Minefield.svelte";

    let minefield: Minefield;

    function resetMinefield(cols: number, rows: number, mines: number) {
        minefield.reset(cols, rows, mines);
    }
</script>

<div>
    <MenuBar {resetMinefield} />
    <Minefield bind:this={minefield} />
</div>

<style>
    div {
        background-color: #dddddd;

        padding: 1em;
        border-radius: 1em;

        border: 5px solid oklch(0.75 0.15 10deg);

        display: flex;
        flex-direction: column;
        align-items: stretch;
        justify-content: center;
        gap: 1em;
    }
</style>
