import Image from "next/image"

type ImageAndNameComponentProps = {
    imageUrl: string
    name: string
}

function ImageAndNameComponent({ imageUrl, name }: ImageAndNameComponentProps) {
    return (
        <div className="flex items-center gap-4">
            <div>
                <Image src={imageUrl} height={40} width={40} alt="" />
            </div>
            <p className="text-base font-medium text-blueDarker">{name}</p>
        </div>
    )
}

export default ImageAndNameComponent