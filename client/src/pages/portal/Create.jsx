import { Button } from "@/components/ui/button"
import {
  Field,
  FieldDescription,
  FieldGroup,
  FieldLabel,
  FieldLegend,
  FieldSeparator,
  FieldSet,
} from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { Checkbox } from "@/components/ui/checkbox"
import { useState } from "react"
import axios from 'axios'
import toast from 'react-hot-toast'

export default function Create() {

  const [fileName, setFileName] = useState("")
  const [file, setFile] = useState(null)
  const [fileDescription, setFileDescription] = useState("")

  const uploadHandler = async (e) => {
    e.preventDefault();
    try {
      const formData = new FormData();
      formData.append("fileName", fileName)
      formData.append("fileDescription", fileDescription)
      formData.append("file", file)
      const response = await axios.post('http://localhost:3000/createFile', formData)

      console.log(response.data.message);
      toast.success(response.data.message)
    } catch (error) {
      console.log(error);
    }
  }


  return (
    <div className="w-full max-w-md p-5">
      <form encType="multipart/form-data" onSubmit={uploadHandler}>
        <FieldGroup>
          <FieldSet>
            <FieldLegend>Upload Files</FieldLegend>
            <FieldDescription>
              Select and upload your documents or images.
            </FieldDescription>

            <FieldGroup>
              <Field>
                <FieldLabel htmlFor="file-title">
                  File Title
                </FieldLabel>
                <Input
                  id="file-title"
                  placeholder="Enter file title" value={fileName} onChange={(e) => setFileName(e.target.value)}
                />
              </Field>

              <Field>
                <FieldLabel htmlFor="file-description">
                  Description
                </FieldLabel>
                <Input
                  id="file-description"
                  placeholder="Enter file description" value={fileDescription} onChange={(e) => setFileDescription(e.target.value)}
                />
              </Field>

              <Field>
                <FieldLabel htmlFor="file-upload">
                  Choose File
                </FieldLabel>
                <Input
                  id="file-upload"
                  type="file"
                  required
                  onChange={(e) => setFile(e.target.files[0])}
                />
                <FieldDescription>
                  Select a file from your device.
                </FieldDescription>
              </Field>

            </FieldGroup>
          </FieldSet>

          <FieldSeparator />

          <FieldSet>
            <FieldLegend>Upload Preferences</FieldLegend>
            <FieldDescription>
              Configure your file upload preferences.
            </FieldDescription>

            <Field orientation="horizontal">
              <Checkbox
                id="public-file"
                defaultChecked={false}
              />
              <FieldLabel
                htmlFor="public-file"
                className="font-normal"
              >
                Make files publicly accessible
              </FieldLabel>
            </Field>
          </FieldSet>

          <Field orientation="horizontal">
            <Button type="submit">
              Upload Files
            </Button>
            <Button variant="outline" type="button">
              Cancel
            </Button>
          </Field>
        </FieldGroup>
      </form>
    </div>
  )
}
