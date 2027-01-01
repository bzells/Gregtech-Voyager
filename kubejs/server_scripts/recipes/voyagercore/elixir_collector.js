ServerEvents.recipes((event) => {
    
    event.recipes.gtceu.elixir_collector("kubejs:elixir")
    .outputFluids(`kubejs:elixir 1`)
    .duration(10)


})
