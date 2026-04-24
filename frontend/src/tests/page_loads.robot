*** Settings ***
Library    Browser
Library    OperatingSystem


*** Variables ***
${DEFAULT_BROWSER}    chromium
${DEFAULT_BASE_URL}    http://localhost:5173


*** Test Cases ***
Page Should Show Tool To Family App Text
    ${BROWSER}=    Get Environment Variable    BROWSER    ${DEFAULT_BROWSER}
    ${BASE_URL}=    Get Environment Variable    BASE_URL    ${DEFAULT_BASE_URL}
    New Browser    ${BROWSER}    headless=False
    New Context
    New Page    ${BASE_URL}
    Wait For Elements State    css=body    visible    15s
    ${body_text}=    Get Text    css=body
    Should Contain    ${body_text}    Tool To Family App
    Close Browser

