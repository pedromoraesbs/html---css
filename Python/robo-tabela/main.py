from io import StringIO

import pandas as pd
from selenium import webdriver
from selenium.webdriver.common.by import By
from selenium.webdriver.support.ui import WebDriverWait
from selenium.webdriver.support import expected_conditions as EC

URL_LOGIN = "https://dashweb.binario.net/login"
URL_

driver = webdriver.Chrome()
driver.maximize_window()
espera = WebDriverWait(driver, 15)

try:
    # --- Login manual ---
    driver.get(URL_LOGIN)
    input("Faça o login no navegador e, quando terminar, aperte ENTER aqui... ")

    # --- Tabela ---
    driver.get(URL_TABELA)
    tabela = espera.until(
        EC.presence_of_element_located((By.CSS_SELECTOR, "table.dados"))
    )

    df = pd.read_html(StringIO(tabela.get_attribute("outerHTML")))[0]
    print(df.head())
    df.to_csv("tabela.csv", index=False, encoding="utf-8-sig")

finally:
    driver.quit()