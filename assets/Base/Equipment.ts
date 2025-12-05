import IItem from "db://assets/Base/IItem";
import { EQUIPMENT_TYPE } from "db://assets/Enums";
export default interface IEquipment extends IItem {
    type: EQUIPMENT_TYPE;
}
