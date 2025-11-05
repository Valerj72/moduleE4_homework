class Appliance {
 constructor(name) {
 this.testy = 'device';
 this. name = name;
 this. hasFlat = true;

 }

 powerCons(){
  return `Turn on/off ${power} w`
}

}

class ElectricalAppliance extends Appliance {
 constructor(electrical, appliance, electricalAppliance){
  super(name);
  this.electrical = electrical;
  this.name = electrical ? appliance : electricalAppliance;
 }

 powerCons(){
  if (electrical) {
   return `I am in` + this.name
  } else {
    return super.powerCons()
  }
 }
}

const tablelamp = new ElectricalAppliance(true, 'device');
console.log(electrical.powerCons())


