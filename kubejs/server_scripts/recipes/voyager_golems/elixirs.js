ServerEvents.recipes((event) => {

    function elixir(type, eut)
    {
        event.recipes.gtceu.fluid_solidifier(`kubejs:${type}_tiny`)
        .inputFluids(`kubejs:${type} 125`)
        .itemOutputs(`voyager_golems:tiny_jellied_${type}`)
        .notConsumable("gtceu:ball_casting_mold")
        .circuit(0)
        .duration(20)
        .EUt(eut)

        event.recipes.gtceu.fluid_solidifier(`kubejs:${type}_big`)
        .inputFluids(`kubejs:${type} 8000`)
        .itemOutputs(`voyager_golems:jellied_${type}`)
        .notConsumable("gtceu:ball_casting_mold")
        .duration(100)
        .circuit(1)
        .EUt(eut)

        event.recipes.gtceu.extractor(`kubejs:tiny_${type}_to_fluid`)
        .itemInputs(`voyager_golems:tiny_jellied_${type}`)
        .outputFluids(`kubejs:${type} 125`)
        .duration(20)
        .circuit(0)
        .EUt(eut)

        event.recipes.gtceu.extractor(`kubejs:big_${type}_to_fluid`)
        .itemInputs(`voyager_golems:jellied_${type}`)
        .outputFluids(`kubejs:${type} 8000`)
        .duration(200)
        .circuit(1)
        .EUt(eut)
    }

    elixir('elixir', 8)
    elixir('enriched_elixir', 480)
    elixir('dark_elixir', 120)
    elixir('golden_elixir', 7860)

});
