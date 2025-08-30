import { useBlockProps, RichText } from '@wordpress/block-editor';

export default function save({ attributes }) {

	const action = 'https://rudrastyh.us14.list-manage.com/subscribe/post?u=1828b9fa70c6e326a1aba64f2&amp;id=' + attributes.listId + '&amp;f_id=003944e0f0'

	return (
		<div {...useBlockProps.save()}>
			<div className="my-subscribtion-block-wrapper">
				<div className="my-subscribtion-block-image" style={{ backgroundImage: 'url(' + attributes.image.url + ')' }}></div>
				<div className="my-subscribtion-block-content">
					<RichText.Content tagName="h3" value={attributes.titleText} />
					<RichText.Content tagName="span" value={attributes.justText} />
					<form action={action}>
						<input type="email" name="EMAIL" placeholder="Your email" />
						{ /* <span>Subscribe</span> */}
						<RichText.Content tagName="button" value={attributes.btnText} />
						<input type="hidden" name="opt_in" value={attributes.doubleoptin ? 'yes' : 'no'} />
					</form>
				</div>
			</div>
		</div>
	);
}
