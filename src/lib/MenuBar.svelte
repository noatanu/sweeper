<script lang="ts">
    interface Props {
        resetMinefield: (cols: number, rows: number, mines: number) => void;
    }

    let { resetMinefield }: Props = $props();

    let cols: number = $state(10);
    let rows: number = $state(10);
    let mines: number = $state(10);
</script>

<nav>
    <input bind:value={cols} type="number" name="cols" id="cols-input" />
    <input bind:value={rows} type="number" name="rows" id="rows-input" />
    <input bind:value={mines} type="number" name="mines" id="mines-input" />
    <button onclick={() => resetMinefield(cols, rows, mines)}>Reset</button>
</nav>

<style></style>
