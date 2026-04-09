class Scooter {
    public id: number;
    public nombre: string;
    public distancia_maxima: string;
    public velocidad_maxima: string;
    public potencia_maxima: string;
    public peso: string;
    public descripcion: string;

    constructor(cod: number, nom: string, dis: string, velo: string, pot: string, pes: string, descr: string) {
        this.id = cod;
        this.nombre = nom;
        this.distancia_maxima = dis;
        this.velocidad_maxima = velo;
        this.potencia_maxima = pot;
        this.peso = pes;
        this.descripcion = descr;
    }

    public static getData = (mapScooter: any): Scooter[] => {
        let arrScooter: Scooter[] = [];
        
        mapScooter.map((scoter: any) => {
            scoter.attributes.id=scoter.id;
            arrScooter.push(scoter.attributes);
        });
        return arrScooter;
    }

}
export default Scooter;
