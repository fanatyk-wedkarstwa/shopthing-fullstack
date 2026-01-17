import { FaEdit, FaTrashAlt } from "react-icons/fa";
import { useStore } from "../zustandStore";
import {
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  TextField,
} from "@mui/material";
import { useState } from "react";

function ProductCard({ _id, image, name, price }) {
  const [dialogOpen, setDialogOpen] = useState(false);
  const [product, setProduct] = useState({
    name: name,
    price: price,
    image: image,
  });

  const deleteProduct = useStore((state) => state.deleteProduct);
  const updateProduct = useStore((state) => state.updateProduct);
  const fetchProducts = useStore((state) => state.fetchProducts);

  async function handleUpdateProduct() {
    await updateProduct(_id, product);
    fetchProducts();
  }

  async function handleDeleteProduct() {
    await deleteProduct(_id);
    fetchProducts();
  }

  function handleOpenDialog() {
    setDialogOpen(true);
  }

  function handleCloseDialog() {
    setDialogOpen(false);
  }

  function handleNameChange(event) {
    setProduct({
      ...product,
      name: event.target.value,
    });
  }
  function handlePriceChange(event) {
    setProduct({
      ...product,
      price: event.target.value,
    });
  }
  function handleImageChange(event) {
    setProduct({
      ...product,
      image: event.target.value,
    });
  }

  return (
    <>
      <div className="flex flex-col justify-between dark:bg-cardBg bg-cardBgLight dark:text-white text-black rounded-xl w-[95%]">
        <div className="h-60">
          <img
            src={image}
            className="h-full w-full object-cover rounded-t-xl"
          />
        </div>
        <div className="flex flex-col p-4 rounded-b-xl">
          <div>
            <h3 className="text-xl font-medium">{name}</h3>
            <p className="my-2">${price}</p>
          </div>
          <div className="flex gap-2">
            <div
              className="productCardIcon bg-iconBlue hover:cursor-pointer"
              onClick={handleOpenDialog}
            >
              <FaEdit />
            </div>
            <div
              className="productCardIcon bg-iconRed hover:cursor-pointer"
              onClick={handleDeleteProduct}
            >
              <FaTrashAlt />
            </div>
          </div>
        </div>
      </div>
      <Dialog
        open={dialogOpen}
        onClose={handleCloseDialog}
        sx={{
          "& .MuiDialog-paper": { backgroundColor: "#181922" },
          "& .MuiDialog-paper *": { color: "white" },
        }}
      >
        <DialogTitle>Update Product</DialogTitle>
        <DialogContent>
          <TextField
            autoFocus
            required
            margin="dense"
            id="name"
            name="name"
            label="Product Name"
            type="text"
            value={product.name}
            onChange={handleNameChange}
            fullWidth
            variant="standard"
          />
          <TextField
            required
            margin="dense"
            id="price"
            name="price"
            label="Product Price"
            type="text"
            value={product.price}
            onChange={handlePriceChange}
            fullWidth
            variant="standard"
          />
          <TextField
            required
            margin="dense"
            id="image"
            name="image"
            label="Image URL"
            type="url"
            value={product.image}
            onChange={handleImageChange}
            fullWidth
            variant="standard"
          />
        </DialogContent>
        <DialogActions>
          <Button onClick={handleCloseDialog}>Cancel</Button>
          <Button onClick={handleUpdateProduct}>Update</Button>
        </DialogActions>
      </Dialog>
    </>
  );
}

export default ProductCard;
