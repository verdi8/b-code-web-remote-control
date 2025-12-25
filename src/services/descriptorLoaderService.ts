import { ref } from 'vue'
import yaml from 'js-yaml'

// Fonction pour charger les données YAML
export async function loadDescriptor(filePath: string) {
  const response = await fetch(filePath)
  const yamlText = await response.text()
  descriptor.value = yaml.load(yamlText)
}