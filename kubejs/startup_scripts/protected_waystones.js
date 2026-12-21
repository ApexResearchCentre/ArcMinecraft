BlockEvents.modification(event => {
  event.modify(/^waystones:.*/, block => {
    block.destroySpeed = -1
    block.explosionResistance = 3600000
  })
})