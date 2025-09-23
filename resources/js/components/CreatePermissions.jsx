import {useForm} from "@inertiajs/react";
import React from "react";

export default function CreatePermissions() {
    const {data, setData, post, processing, errors} = useForm({
        name: '',
    });

    const submit = (e) => {
        e.preventDefault();
        post(route('permissions.store'), {
            onSuccess: () => reset(),
            });
    };

    return (
        <form onSubmit={submit}>
            <div>
                <label htmlFor="name">Permission Name</label>
                <input
                    type="text"
                    value={data.name}
                    onChange={(e) => setData('name', e.target.value)}
                    required
                />
                {errors.name && <div style={{color: 'red'}}>{errors.name}</div>}
            </div>
            <button type="submit" disabled={processing}>
                {processing ? 'Creating...' : 'Create Permission'}Create Permssion</button>
        </form>
    );
}