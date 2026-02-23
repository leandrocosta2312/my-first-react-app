import { products } from "@/data/products"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "../ui/table"

function ProductTable() {
    return <>
        <Table>
            <TableHeader>
                <TableRow>
                    <TableHead className="w-80">Id</TableHead>
                    <TableHead>Name</TableHead>
                    <TableHead className="text-right">Price</TableHead>
                </TableRow>
            </TableHeader>
            <TableBody>
                {products.map(product =>
                    <TableRow key={product.id}>
                        <TableCell>{product.id}</TableCell>
                        <TableCell>{product.name}</TableCell>
                        <TableCell className="text-right">{product.price}</TableCell>
                    </TableRow>
                )}
            </TableBody>
        </Table>


    </>
}

export default ProductTable