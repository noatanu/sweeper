interface Pos {
    col: number;
    row: number;
}

export class CellData {
    isUncovered: boolean = $state(false);
    isFlagged: boolean = $state(false);
    isTrapped: boolean = $state(false);

    trappedNeighbors: number = $state(0);
}

let NEIGHBOR_OFFSETS: Pos[] = [
    { col: -1, row: -1 },
    { col: 0, row: -1 },
    { col: 1, row: -1 },
    { col: 1, row: 0 },
    { col: 1, row: 1 },
    { col: 0, row: 1 },
    { col: -1, row: 1 },
    { col: -1, row: 0 },
];

function offsetPos(pos: Pos, offset: Pos): Pos {
    return { col: pos.col + offset.col, row: pos.row + offset.row };
}

function* getNeighboringPositions(pos: Pos) {
    for (let offset of NEIGHBOR_OFFSETS) {
        yield offsetPos(pos, offset);
    }
}

function fractionalChance(num: number, den: number): boolean {
    return Math.random() * den < num;
}

export class MinefieldData {
    rows: number = $state(0);
    columns: number = $state(0);
    cells: CellData[] = $state([]);
    uncoveredCells: number = $state(0);
    flaggedCells: number = $state(0);
    trappedCells: number = $state(0);

    constructor(rows: number, columns: number, mines: number) {
        this.regenerate(rows, columns, mines);
    }

    *getAllPositions(): Generator<Pos> {
        for (let row = 0; row < this.rows; row++) {
            for (let col = 0; col < this.columns; col++) {
                yield { col: col, row: row };
            }
        }
    }

    regenerate(rows: number, columns: number, mines: number) {
        this.rows = rows;
        this.columns = columns;
        this.cells = [];
        this.uncoveredCells = 0;
        this.flaggedCells = 0;
        this.trappedCells = mines;

        const totalCells = rows * columns;

        for (let i = 0; i < totalCells; i++) {
            let newCell = new CellData();
            if (i < mines) {
                newCell.isTrapped = true;
            }
            this.cells.push(newCell);
        }

        for (let i = totalCells - 1; i >= 1; i--) {
            const j: number = Math.floor(Math.random() * (i + 1));

            const temp: boolean = this.cells[i].isTrapped;
            this.cells[i].isTrapped = this.cells[j].isTrapped;
            this.cells[j].isTrapped = temp;
        }

        for (let pos of this.getAllPositions()) {
            let cell = this.getCell(pos);
            cell.trappedNeighbors = this.countTrappedNeighbors(pos);
        }
    }

    posInBounds(pos: Pos): boolean {
        return (
            pos.col >= 0 &&
            pos.row >= 0 &&
            pos.col < this.columns &&
            pos.row < this.rows
        );
    }

    getCell(pos: Pos): CellData {
        return this.cells[pos.col + pos.row * this.columns];
    }

    getCellMaybe(pos: Pos): CellData | null {
        if (!this.posInBounds(pos)) {
            return null;
        }
        return this.getCell(pos);
    }

    isCellTrapped(pos: Pos): boolean {
        const cell = this.getCellMaybe(pos);
        if (cell === null) {
            return false;
        }
        return cell.isTrapped;
    }

    countTrappedNeighbors(pos: Pos): number {
        let count = 0;
        for (let neighbor of getNeighboringPositions(pos)) {
            if (this.isCellTrapped(neighbor)) {
                count++;
            }
        }

        return count;
    }

    /*
        Flood-fill (node):
        1. Set Q to the empty queue or stack.
        2. Add node to the end of Q.
        3. While Q is not empty:
        4.   Set n equal to the first element of Q.
        5.   Remove first element from Q.
        6.   If n is Inside:
                Set the n
                Add the node to the west of n to the end of Q.
                Add the node to the east of n to the end of Q.
                Add the node to the north of n to the end of Q.
                Add the node to the south of n to the end of Q.
        7. Continue looping until Q is exhausted.
        8. Return.
    */

    reveal_rec(pos: Pos): void {
        let cell = this.getCell(pos);

        if (cell.isUncovered) {
            return;
        }

        this.uncoverCell(pos);

        if (cell.trappedNeighbors > 0) { 
            return;
        }

        for (const neighbor of getNeighboringPositions(pos)) {
            if (!this.posInBounds(neighbor)) {
                continue;
            }

            this.reveal_rec(neighbor);
        }
    }

    uncoverCell(pos: Pos): void {
        let cell = this.getCell(pos);
        if (!cell.isUncovered) {
            cell.isUncovered = true;
            this.uncoveredCells++;
        }
    }

    toggleFlag(pos: Pos): void {
        let cell = this.getCell(pos);
        if (cell.isFlagged) {
            cell.isFlagged = false;
            this.flaggedCells--;
        } else {
            cell.isFlagged = true;
            this.flaggedCells++;
        }
    }
}
