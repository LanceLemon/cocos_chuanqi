import IItem from "db://assets/Base/IItem";
import { EQUIPMENT_TYPES } from "db://assets/Enums";
export default interface IEquipment extends IItem {
    type: EQUIPMENT_TYPES;
}
