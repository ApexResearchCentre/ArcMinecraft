ServerEvents.recipes(event => {
  event.remove({ mod: 'waystones' })
})

LootJS.modifiers(event => {
  event.addTableModifier(/.*/)
    .removeLoot('@waystones')
})