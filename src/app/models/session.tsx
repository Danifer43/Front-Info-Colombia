class Session{
    public id:number;
    public identifier:string;
    public password:string

    constructor(cod:number, ide:string, pass:string){
        this.id = cod;
        this.identifier = ide;
        this.password = pass;
    }

}
export default Session;