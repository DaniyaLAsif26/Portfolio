/** False while text is missing or still has a [placeholder], so unfinished copy never reaches visitors. */
export const isFilled = (text) => Boolean(text) && !/\[[^\]]+\]/.test(text)
