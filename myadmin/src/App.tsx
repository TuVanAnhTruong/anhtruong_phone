import {
  Admin,
  Resource,
  ShowGuesser,
  EditGuesser,
  CustomRoutes,
} from "react-admin";
import { Route } from "react-router-dom";
import { Layout } from "./Layout";
import CategoryIcon from "@mui/icons-material/Category";
import Inventory2Icon from "@mui/icons-material/Inventory2";
import { dataProvider } from "./dataProvider";
import { Dashboard } from "./Dashboard";
import { authProvider } from "./authProvider";
import {
  CategoryList,
  CategoryCreate,
  CategoryEdit,
} from "./component/Category";
import ShoppingCartIcon from "@mui/icons-material/ShoppingCart";
import { ProductList, ProductCreate, ProductEdit } from "./component/Product";
import ProductImageUpdate from "./component/ProductImageUpdate";
import { CartList, CartShow } from "./component/Cart";

export const App = () => {
  return (
    <Admin
      authProvider={authProvider}
      layout={Layout}
      dataProvider={dataProvider}
      dashboard={Dashboard}
    >
      {/*
        <Resource name="posts" list={ListGuesser} edit={EditGuesser} create={CreateGuesser} icon={PostIcon} />
        <Resource name="users" list={UserList} show={ShowGuesser} icon={UserIcon} />
        */}
      <CustomRoutes>
        <Route
          path="/products/:id/update-image"
          element={<ProductImageUpdate />}
        />
      </CustomRoutes>
      <Resource
        name="categories"
        list={CategoryList}
        create={CategoryCreate}
        edit={CategoryEdit}
        icon={CategoryIcon}
      />
      <Resource
        name="products"
        list={ProductList}
        create={ProductCreate}
        edit={ProductEdit}
        icon={CategoryIcon}
      />
      <Resource
        name="carts"
        list={CartList}
        show={CartShow}
        icon={ShoppingCartIcon}
      />
    </Admin>
  );
};
