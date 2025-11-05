function Appliance(name){
  this.testy = 'device'
  this.name = name
}

Appliance.prototype.powerCons = function(power){
  console.log(`Turn on/off ${power} w`)
}

function ElectricalAppliance(name, electrical){
  this.name = name,
  this.electrical = electrical
}

ElectricalAppliance.prototype = new Appliance()


const tablelamp = new ElectricalAppliance('tablelamp', 'electrical');
const computer = new ElectricalAppliance('computer', 'electrical');

tablelamp.powerCons(20)
computer.powerCons(37)

console.log(tablelamp, computer)
