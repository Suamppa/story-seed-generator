/**
 * @template T
 * @param {T[]} list
 * @returns {T}
 */
export function randomItem(list) {
    return list[Math.floor(Math.random() * list.length)];
}
