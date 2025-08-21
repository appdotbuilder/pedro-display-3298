import { type NameResponse } from '../schema';

export async function getName(): Promise<NameResponse> {
    // This is a simple handler that returns the name "Pedro"
    // The goal of this handler is to provide the name to be displayed on the screen
    return {
        name: "Pedro"
    };
}