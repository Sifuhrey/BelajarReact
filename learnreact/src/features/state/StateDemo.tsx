import { useState, useCallback } from 'react'
import NameInput from './NameInput'
import Button from './Button'
import Teks from './Teks'
import Title from './Title'
import HoverBox from './HoverBox'

function StateComponent() {
    const [count, setCount] = useState(20)
    const [name, setName] = useState('')
    const [liked, setLiked] = useState(false)
    const [isHovered, setIsHovered] = useState(false)

    const decreaseAge = useCallback(() => {
        setCount(count - 1)
    }, [count])

    //const decreaseAge = () => setCount((current) => current - 1);
    //const addAge = () => setCount((current) => current + 1);

    function handleLike(e: React.ChangeEvent<HTMLInputElement>) {
        setLiked(e.target.checked)
    }
    const addAge = useCallback(() => {
        setCount(count + 1)
    }, [count])

    return (
        <div className="flex flex-col gap-4 items-center justify-center">
            <Title />
            <HoverBox isHovered={isHovered} setIsHovered={setIsHovered} />
            <div className="flex flex-row gap-4">
                {' '}
                <Button handleClick={addAge}>Tambah Usia</Button>
                <Button handleClick={decreaseAge}>Kurangi Usia</Button>
            </div>

            <NameInput name={name} onNameChange={setName} />
            <label>
                <input type="checkbox" checked={liked} onChange={handleLike} />{' '}
                I understand this
            </label>
            <Teks text="Name" value={name} />
            <Teks text="Age" value={count} />
            <p>
                The user {name} has {liked ? 'understood' : 'not understood'}{' '}
                this.
            </p>
        </div>
    )
}
export default StateComponent
