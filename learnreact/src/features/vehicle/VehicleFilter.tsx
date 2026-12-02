import { useAppDispatch, useAppSelector } from '../../app/redux-plain/hooks'
import { setCountry, setType } from './vehicleSlice'

function VehicleFilter() {
    const dispatch = useAppDispatch()
    const { country, type } = useAppSelector((state) => state.vehicle)
    return (
        <div className="flex  gap-4 items-center justify-center">
            <label className="text-lg mt-5">
                Choose Nation
                <select
                    value={country}
                    onChange={(e) => dispatch(setCountry(e.target.value))}
                    className=" p-1 rounded bg-white mx-2"
                >
                    <option value="usa">United States</option>
                    <option value="germany">Germany</option>
                    <option value="ussr">Russia</option>
                    <option value="britain">Great Britain</option>
                    <option value="france">France</option>
                    <option value="japan">Japan</option>
                    <option value="italy">Italy</option>
                    <option value="sweden">Sweden</option>
                    <option value="china">China</option>
                    <option value="israel">Israel</option>
                </select>
            </label>
            <label className="text-lg mt-5">
                Choose Type
                <select
                    value={type}
                    onChange={(e) => dispatch(setType(e.target.value))}
                    className=" p-1 rounded bg-white mx-2"
                >
                    <option value="light_tank">Light Tank</option>
                    <option value="medium_tank">Medium Tank</option>
                    <option value="heavy_tank">Heavy Tank</option>
                    <option value="tank_destroyer">Tank Destroyer</option>
                    <option value="spaa">SPAA</option>
                    <option value="attack_helicopter">Attack Helicopter</option>
                    <option value="utility_helicopter">
                        Utility Helicopter
                    </option>
                    <option value="fighter">Fighter</option>
                    <option value="assault">Assault</option>
                    <option value="bomber">Bomber</option>
                    <option value="destroyer">Destroyer</option>
                    <option value="light_cruiser">Light Cruiser</option>
                    <option value="boat">Boat</option>
                    <option value="heavy_boat">Heavy Boat</option>
                    <option value="barge">Barge</option>
                    <option value="heavy_cruiser">Heavy Cruiser</option>
                    <option value="battleship">Battleship</option>
                    <option value="battlecruiser">Battlecruiser</option>
                </select>
            </label>
        </div>
    )
}

export default VehicleFilter
