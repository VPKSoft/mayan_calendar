/** The error thrown for an invalid Maya or western date. */
class MayanDateError extends Error {
    constructor(message: string) {
        super(message);
        this.name = "MayanDateError";
    }
}

export { MayanDateError };
