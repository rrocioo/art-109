

const txtReset = documentQuerySelector("#write")
const button = documentQuerySelector(".buttons")

button.addEventListener("click", () => {
    txtReset.value = "clear";
})