def obtener_fecha_nacimiento(curp : str):
    """ Maneja la fecha de nacimiento de acurdo a la RENAPO
        Si el penultimo caracter de la curp es un numero : nacio en los 1900s
        Si es una letra Nacio en los 2000 para delante 
    """
    year_str = curp[4:6]
    month = curp[6:8]
    day = curp[8:10]
    penultimo_caracter = curp[16]
    
    if penultimo_caracter.isdigit(): # Es un número: Nació en los 1900s
        year = int(year_str) + 1900
    else: # Nació en los 2000s
        year = int(year_str) + 2000

    return f"{year}-{month}-{day}"

def validar_curp(estatus_curp) :
    if not estatus_curp : return
    estatus_invalidos = ['BAP', 'BSU', 'BD', 'BDM']
        
    if estatus_curp in estatus_invalidos :
        raise ValueError(f"La CURP presenta una anomalía en RENAPO (Estatus: {estatus_curp}). No es posible realizar el registro.")
    return True # devuelve true si es valida
