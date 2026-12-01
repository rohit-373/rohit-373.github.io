const DATA_DIR = "data";

export async function fetchData(name) {
    const res = await fetch(`${DATA_DIR}/${name}.json`);
    if (!res.ok) throw new Error(`Failed to load ${name}.json`);
    return res.json();
}