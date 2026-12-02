import Select from 'react-select'
import { category, type CategoryOption } from './category'

type HeroFilterProps = {
    value: CategoryOption[]
    onChange: (options: CategoryOption[]) => void
}

function HeroFilter({ value, onChange }: HeroFilterProps) {
    return (
        <Select<CategoryOption, true>
            inputId="hero-filter"
            aria-label="Filter heroes by role and lane"
            isMulti
            options={category}
            value={value}
            onChange={(options) => onChange([...options])}
            className="text-black"
            placeholder="Choose roles and lanes..."
            closeMenuOnSelect={false}
        />
    )
}

export default HeroFilter
