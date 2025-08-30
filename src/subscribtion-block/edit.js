import { __ } from '@wordpress/i18n';
import { InspectorControls, MediaUpload, RichText, useBlockProps } from '@wordpress/block-editor';
import { PanelBody } from '@wordpress/components'
import './editor.scss';
import { TextControl, PanelRow, CheckboxControl, Button } from '@wordpress/components';

export default function Edit({ attributes, setAttributes }) {
	return (
		<>	

			<InspectorControls>
				<PanelBody title="Mailchip" initialOpen={false}>
					<PanelRow>
						<TextControl
							label="List ID"
							value={attributes.listId}
							onChange={(listId) =>
								setAttributes({ listId })
							}
						/>
					</PanelRow>
					<PanelRow>
						<CheckboxControl
							label="Double opt in"
							checked={attributes.doubleoptin}
							onChange={() =>
								setAttributes({ doubleoptin: !attributes.doubleoptin })
							}
						/>
					</PanelRow>
				</PanelBody>
				<PanelBody title="Image" initialOpen={true}>
					<MediaUpload
						title="Select form image"
						allowedTypes={['image/jpeg', 'image/png']}
						value={attributes.image.id}
						onSelect={(image) =>
							setAttributes({ image: { id: image.id, url: image.url, } })
						}
						render={({ open }) => {

							if (0 === attributes.image.id) {
								return <Button onClick={open}>Select Image</Button>
							} else {
								return <>
									<img src={attributes.image.url} onClick={open} />
									<Button
										onClick={() => setAttributes({ image: { id: 0, url: '', } })}
									>Delete</Button>
								</>
							}

						}}
					/>
				</PanelBody>
			</InspectorControls>

			<div {...useBlockProps()}>
				<div className="my-subscribtion-block-wrapper">
					<div className="my-subscribtion-block-image" style={{ backgroundImage: 'url(' + attributes.image.url + ')' }}></div>
					<div className="my-subscribtion-block-content">
						<RichText
							tagName="h3"
							value={attributes.titleText}
							placeholder="Enter the Title"
							allowedFormats={[]}
							onChange={(titleText) =>
								setAttributes({ titleText })
							}
						/>
						{ /* <h3>Take 10% off your first order</h3> */}
						{ /* <p>Become a subscriber to get 10% off your first purchase.</p> */}
						<RichText
							tagName="p"
							value={attributes.justText}
							allowedFormats={['core/bold', 'core/italic']}
							onChange={(justText) =>
								setAttributes({ justText })
							}
						/>
						<div>
							<span>Your email</span>
							{ /* <span>Subscribe</span> */}
							<RichText
								tagName="span"
								value={attributes.btnText}
								allowedFormats={[]}
								onChange={(btnText) =>
									setAttributes({ btnText })
								}
							/>
						</div>
					</div>
				</div>
			</div>
		</>
	);
}
