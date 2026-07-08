const jadwal = {

    senin: [
        "YOGA",
        "IQBAL"
    ],

    selasa: [
        "BUDI",
        "FADIL"
    ],

    rabu: [
        "FADLY",
        "MUJIMAN"
    ],

    kamis: [
        "YOGA",
        "IQBAL"
    ],

    jumat: [
        "BUDI",
        "FADIL"
    ],

    sabtu: [
        "FADLY",
        "MUJIMAN"
    ],

    minggu: [
        "LIBUR"
    ]

};



for (let hari in jadwal) {

    const tempat = document.getElementById(hari);

    jadwal[hari].forEach(nama => {

        const p = document.createElement("p");

        p.textContent = nama;

        tempat.appendChild(p);

    });

}