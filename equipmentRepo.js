// Repository Pattern
class EquipmentRepo {
  constructor() {
    this.equipmentList = [];
  }

  addEquipment(item) {
    throw new Error("Abstract method!");
  }

  getAvailableEquipment() {
    throw new Error("Abstract method!");
  }

  updateStatus(id, status) {
    throw new Error("Abstract method!");
  }
}
