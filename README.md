# Port-of-Troy

## Frameworks used
Bootstrap, 
React (Vite -> ESLint)

## Commands

### Frontend

#### Update
npm install

#### Start
npm run dev

### Backend
npm start

#### Update
npm install

## Project Structure
└── Port-of-Troy/
    ├── .gitignore
    ├── app_backup.jsx
    ├── LanguageSelector.jsx
    ├── README.md
    ├── Frontend/
    │   ├── .gitignore
    │   ├── eslint.config.js
    │   ├── index.html
    │   ├── package-lock.json
    │   ├── package.json
    │   ├── README.md
    │   ├── vite.config.js
    │   └── src/
    │       ├── App.css
    │       ├── App.jsx
    │       ├── huizen_component.jsx
    │       ├── later_App.jsx
    │       ├── logoPT.png
    │       ├── main.jsx
    │       ├── nepLogin.jsx
    │       ├── nepRegister.jsx
    │       ├── components_d/
    │       │   ├── contentText.jsx
    │       │   ├── dModal.css
    │       │   ├── dModal.jsx
    │       │   ├── footer.css
    │       │   ├── footer.jsx
    │       │   ├── imageSlider.css
    │       │   ├── imageSlider.jsx
    │       │   ├── testContent.jsx
    │       │   ├── routing/
    │       │   │   ├── appRoutes.jsx
    │       │   │   ├── secondCond.jsx
    │       │   │   ├── toSlug.jsx
    │       │   │   ├── useContentText.jsx
    │       │   │   ├── useLang.jsx
    │       │   │   ├── useLanText.jsx
    │       │   │   └── useUiText.jsx
    │       │   ├── restaurant/
    │       │   │   ├── restaurant.css
    │       │   │   ├── restaurantBlock.jsx
    │       │   │   ├── restaurantData.js
    │       │   │   ├── restaurantMenuModal.jsx
    │       │   │   ├── restaurantPage.jsx
    │       │   │   ├── restaurantReservationModal.jsx
    │       │   │   ├── restaurantSelectionModal.jsx
    │       │   │   └── restaurantSelectionResult.jsx
    │       │   ├── park/
    │       │   │   ├── parkData.js
    │       │   │   ├── parkDropdown.css
    │       │   │   ├── parkDropdown.jsx
    │       │   │   └── parkSpecificPage.jsx
    │       │   └── accomodaties/
    │       │       ├── accomodaties.css
    │       │       ├── accomodaties.jsx
    │       │       └── huisData.js
    │       └── components/
    │           ├── Dropdown.jsx
    │           ├── Home.css
    │           ├── Home.jsx
    │           ├── Login.css
    │           ├── Login.jsx
    │           ├── More.jsx
    │           ├── Navbar.jsx
    │           ├── Password.jsx
    │           ├── profiel.jsx
    │           ├── PTImg.png
    │           ├── Signup.css
    │           ├── Signup.jsx
    │           └── style.css
    └── Backend/
        ├── .env
        ├── .gitignore
        ├── app.js
        ├── db_conection.jsx
        ├── LanJson.php
        ├── package-lock.json
        ├── package.json
        ├── README.md
        ├── views/
        │   ├── index.hbs
        │   ├── login.hbs
        │   └── register.hbs
        ├── routes/
        │   ├── auth.js
        │   ├── db.js
        │   ├── huizen.js
        │   ├── pages.js
        │   ├── reserveringen.js
        │   ├── testPage.js
        │   └── user.js
        ├── public/
        │   └── style.css
        ├── controllers/
        │   ├── conAuth.js
        │   └── conReservering.js
        └── LanJsons/
            ├── NL/
            │   ├── UI/
            │   │   └── ui.json
            │   ├── Restaurant/
            │   │   ├── bar-grill-maestrale.json
            │   │   ├── beachclub-calypso.json
            │   │   ├── bistro-das-logbuch.json
            │   │   ├── bistro-lancre-bleue.json
            │   │   ├── brasserie-de-gouden-kiel.json
            │   │   ├── cafe-atlantico.json
            │   │   ├── chiringuito-el-faro.json
            │   │   ├── de-oude-vuurtoren.json
            │   │   ├── der-alte-kompass.json
            │   │   ├── het-kraaiennest.json
            │   │   ├── kade-12.json
            │   │   ├── konoba-troja.json
            │   │   ├── la-cabane-du-pin.json
            │   │   ├── la-taverna-di-ettore.json
            │   │   ├── le-phare-dor.json
            │   │   ├── osteria-del-porto-vecchio.json
            │   │   ├── restaurante-el-puerto.json
            │   │   ├── ristorante-scoglio-bianco.json
            │   │   ├── seaside-grill-poseidon.json
            │   │   └── taberna-o-navegador.json
            │   ├── Park/
            │   │   ├── baia-di-ulisse.json
            │   │   ├── cabo-da-roca.json
            │   │   ├── costa-de-la-luz.json
            │   │   ├── cote-demeraude.json
            │   │   ├── dalmatia-cove.json
            │   │   ├── de-vlaamse-boeg.json
            │   │   ├── duin-en-tij.json
            │   │   ├── isola-del-vento.json
            │   │   ├── kap-arkona.json
            │   │   └── les-pins-dores.json
            │   └── HomePage/
            │       └── Tekst 1.json
            ├── FY/
            │   ├── UI/
            │   │   └── ui.json
            │   ├── Restaurant/
            │   │   ├── bar-grill-maestrale.json
            │   │   ├── beachclub-calypso.json
            │   │   ├── bistro-das-logbuch.json
            │   │   ├── bistro-lancre-bleue.json
            │   │   ├── brasserie-de-gouden-kiel.json
            │   │   ├── cafe-atlantico.json
            │   │   ├── chiringuito-el-faro.json
            │   │   ├── de-oude-vuurtoren.json
            │   │   ├── der-alte-kompass.json
            │   │   ├── het-kraaiennest.json
            │   │   ├── kade-12.json
            │   │   ├── konoba-troja.json
            │   │   ├── la-cabane-du-pin.json
            │   │   ├── la-taverna-di-ettore.json
            │   │   ├── le-phare-dor.json
            │   │   ├── osteria-del-porto-vecchio.json
            │   │   ├── restaurante-el-puerto.json
            │   │   ├── ristorante-scoglio-bianco.json
            │   │   ├── seaside-grill-poseidon.json
            │   │   └── taberna-o-navegador.json
            │   ├── Park/
            │   │   ├── baia-di-ulisse.json
            │   │   ├── cabo-da-roca.json
            │   │   ├── costa-de-la-luz.json
            │   │   ├── cote-demeraude.json
            │   │   ├── dalmatia-cove.json
            │   │   ├── de-vlaamse-boeg.json
            │   │   ├── duin-en-tij.json
            │   │   ├── isola-del-vento.json
            │   │   ├── kap-arkona.json
            │   │   └── les-pins-dores.json
            │   └── HomePage/
            │       └── Text 1.json
            └── EN/
                ├── UI/
                │   └── ui.json
                ├── Restaurant/
                │   ├── bar-grill-maestrale.json
                │   ├── beachclub-calypso.json
                │   ├── bistro-das-logbuch.json
                │   ├── bistro-lancre-bleue.json
                │   ├── brasserie-de-gouden-kiel.json
                │   ├── cafe-atlantico.json
                │   ├── chiringuito-el-faro.json
                │   ├── de-oude-vuurtoren.json
                │   ├── der-alte-kompass.json
                │   ├── het-kraaiennest.json
                │   ├── kade-12.json
                │   ├── konoba-troja.json
                │   ├── la-cabane-du-pin.json
                │   ├── la-taverna-di-ettore.json
                │   ├── le-phare-dor.json
                │   ├── osteria-del-porto-vecchio.json
                │   ├── restaurante-el-puerto.json
                │   ├── ristorante-scoglio-bianco.json
                │   ├── seaside-grill-poseidon.json
                │   └── taberna-o-navegador.json
                ├── Park/
                │   ├── baia-di-ulisse.json
                │   ├── cabo-da-roca.json
                │   ├── costa-de-la-luz.json
                │   ├── cote-demeraude.json
                │   ├── dalmatia-cove.json
                │   ├── de-vlaamse-boeg.json
                │   ├── duin-en-tij.json
                │   ├── isola-del-vento.json
                │   ├── kap-arkona.json
                │   └── les-pins-dores.json
                └── HomePage/
                    └── Text 1.json



## Dev notes
schoolproject folder name mentions
http://localhost/schoolproject/Port-of-Troy/Backend >> http://localhost/Port-of-Troy/Backend

