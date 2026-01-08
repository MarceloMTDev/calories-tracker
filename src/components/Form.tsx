import { categories } from "../data/categories"

export default function Form() {
    return (
        <form className="space-y-5 bg-white shadow p-10 rounded-lg">
            <div className="grid grid-cols-1 gap-3">
                <label className="font-bold" htmlFor="category">Categoría</label>
                <select
                    className="border border-slate-300 p-2 rounded-lg w-full bg-white"
                    id="category">
                    {categories.map(category => (
                        <option key={category.id}
                            value={category.id}>
                            {category.name}
                        </option>
                    ))}
                </select>
            </div>
            <div className="grid grid-cols-1 gap-3">
                <label className="font-bold" htmlFor="activity">Actividad</label>
                <input
                    type="text"
                    id="activity"
                    className="border border-slate-300 p-2 rounded-lg"
                    placeholder="Ej. Comida, Jugo de naranja, Ensalada, Ejercicio, Pesas, Bicicleta, etc" />
            </div>

            <div className="grid grid-cols-1 gap-3">
                <label className="font-bold" htmlFor="calories">Calorias</label>
                <input
                    type="number"
                    id="calories"
                    className="border border-slate-300 p-2 rounded-lg"
                    placeholder="Calorias. Ej. 300 o 500" />
            </div>

            <input
                type="submit"
                className="bg-gray-800 hover:bg-gray-700 w-full p-2 font-bold uppercase text-white cursor-pointer"
                value="Guardar comida o Guardar ejercicio" />

        </form>
    )
}
